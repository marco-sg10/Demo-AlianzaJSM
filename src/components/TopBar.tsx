import { CheckCircle } from 'lucide-react'

const TopBar = () => {
  return (
    <div className="h-[36px] bg-[#0B3A8F] flex items-center justify-center">
      <div className="mx-auto max-w-[1320px] px-8 w-full">
        <div className="flex items-center justify-center gap-6 md:gap-12 text-white text-xs md:text-sm font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle size={14} />
            <span>Uniforme y primer mes incluidos</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
