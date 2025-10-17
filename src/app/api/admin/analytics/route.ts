import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { db } from '@/lib/db'

// Helper function to verify admin token
function verifyAdminToken(request: NextRequest) {
  const token = request.cookies.get('admin-token')?.value
  
  if (!token) {
    return null
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    return decoded
  } catch (error) {
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    const admin = verifyAdminToken(request)
    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get message statistics
    const totalMessages = await db.contactMessage.count()
    const unreadMessages = await db.contactMessage.count({
      where: { isRead: false },
    })

    // Get messages per day for the last 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const messagesByDay = await db.contactMessage.groupBy({
      by: ['createdAt'],
      where: {
        createdAt: {
          gte: thirtyDaysAgo,
        },
      },
      _count: {
        id: true,
      },
    })

    // Format data for chart
    const chartData: Array<{ date: string; messages: number }> = []
    const today = new Date()
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      date.setHours(0, 0, 0, 0)
      
      const nextDate = new Date(date)
      nextDate.setDate(nextDate.getDate() + 1)
      
      const dayMessages = messagesByDay.filter(item => {
        const itemDate = new Date(item.createdAt)
        return itemDate >= date && itemDate < nextDate
      })
      
      chartData.push({
        date: date.toISOString().split('T')[0],
        messages: dayMessages.reduce((sum, item) => sum + item._count.id, 0),
      })
    }

    // Get page views (simplified - in production you'd use a proper analytics service)
    const pageViews = await db.analytics.groupBy({
      by: ['page'],
      _sum: {
        visits: true,
      },
    })

    return NextResponse.json({
      totalMessages,
      unreadMessages,
      chartData,
      pageViews: pageViews.map(item => ({
        page: item.page,
        visits: item._sum.visits || 0,
      })),
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { page } = await request.json()

    // Update or create page view record
    const existingPage = await db.analytics.findFirst({
      where: { page }
    })

    if (existingPage) {
      await db.analytics.update({
        where: { id: existingPage.id },
        data: {
          visits: {
            increment: 1,
          },
          lastVisited: new Date(),
        },
      })
    } else {
      await db.analytics.create({
        data: {
          page,
          visits: 1,
          lastVisited: new Date(),
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Page view error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}