import * as Dialog from '@radix-ui/react-dialog'
import type { Transformations } from '@/types/types'
import CharacterPowerProgress from '@/components/Characters/CharacterPowerProgress'
import { formatKiForDisplay, formatPowerLevelsDisplay } from '@/utils/Kiformatter'

interface TransformationsDialogProps {
    transformation: Transformations
    maxKi: bigint
    currentKi: bigint | null
    percentage: number
}

export default function TransformationsDialog({
    transformation,
    maxKi,
    currentKi,
    percentage,
}: TransformationsDialogProps) {
    return (
        <Dialog.Portal>
            {/* Backdrop */}
            <Dialog.Overlay className='fixed inset-0 z-40 bg-black/80 backdrop-blur-xs transition-opacity' />

            {/* Centered Modal */}
            <Dialog.Content className='fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border-2 border-card bg-linear-to-b from-orange-950 via-neutral-950 to-black p-6 shadow-[0_0_40px_rgba(250,118,22,0.45)] focus:outline-none'>
                {/* Subtle top radial glow matching the card */}
                <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(234,179,8,0.15),transparent_60%)]' />

                {/* Close Button */}
                <Dialog.Close asChild>
                    <button
                        aria-label='Close dialog'
                        className='absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-orange-500/30 bg-black/60 text-sm text-orange-200 transition-colors hover:border-orange-400 hover:bg-orange-900/50 hover:text-white'
                    >
                        ✕
                    </button>
                </Dialog.Close>

                {/* Responsive Two-Column Interior */}
                <div className='relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center'>
                    {/* Left Column: Character Artwork */}
                    <div className='relative flex items-center justify-center rounded-lg border border-orange-500/20 bg-black/40 p-4'>
                        <img
                            src={transformation.image}
                            alt={transformation.name}
                            className='max-h-[50dvh] w-full object-contain drop-shadow-[0_0_15px_rgba(250,118,22,0.4)]'
                        />
                    </div>

                    {/* Right Column: Title, Stats & Ki Breakdown */}
                    <div className='flex flex-col justify-between space-y-4'>
                        <div>
                            <Dialog.Title className='text-2xl font-bold uppercase tracking-wider text-transformation-gold'>
                                {transformation.name}
                            </Dialog.Title>
                            <Dialog.Description className='mt-1 text-xs uppercase tracking-widest text-orange-300/70'>
                                Transformation Power Profile
                            </Dialog.Description>
                        </div>

                        <div className='space-y-2 rounded-lg border border-orange-500/20 bg-black/50 p-4'>
                            <div className='flex items-center justify-between text-xs text-orange-200/80'>
                                <span>Power Scale</span>
                                <span>
                                    {currentKi !== null ? formatPowerLevelsDisplay(currentKi, maxKi) : 'N/A'}
                                </span>
                            </div>

                            <CharacterPowerProgress percentage={percentage} />

                            <div className='pt-1 text-right text-sm font-semibold text-primary'>
                                Ki: {formatKiForDisplay(transformation.ki)}
                            </div>
                        </div>
                    </div>
                </div>
            </Dialog.Content>
        </Dialog.Portal>
    )
}