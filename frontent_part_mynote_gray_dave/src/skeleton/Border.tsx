
export default function Border({ isOffer, children }: { isOffer: boolean | undefined, children: React.ReactNode }) {
  if (!isOffer)
    return <>{children}</>;
  return (
    <div className="relative rounded-3xl p-1">
      <div className="absolute inset-0 bg-linear-to-r from-amber-300 to-orange-500 rounded-3xl p-0.5"></div>
      <div className="w-auto h-auto bg-white/80 dark:bg-gray-800/80 rounded-3xl">
        {children}
      </div>
    </div>
  )
}