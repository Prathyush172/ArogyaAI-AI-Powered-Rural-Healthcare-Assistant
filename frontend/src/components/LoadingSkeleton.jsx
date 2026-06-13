import React from 'react'

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-24 skeleton w-full"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-28 skeleton w-full"></div>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-80 skeleton w-full"></div>
        <div className="h-80 skeleton w-full"></div>
      </div>
    </div>
  )
}

export function CardSkeleton() {
  return <div className="h-32 skeleton w-full rounded-xl"></div>
}

export function ListSkeleton({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-16 skeleton w-full rounded-lg"></div>
      ))}
    </div>
  )
}
