import type { ProfilerOnRenderCallback } from 'react'

export const handleRender: ProfilerOnRenderCallback = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
) => {
    console.table([{
        id,
        phase,
        actualDuration: Number(actualDuration.toFixed(2)),
        baseDuration: Number(baseDuration.toFixed(2)),
        startTime: Number(startTime.toFixed(2)),
        commitTime: Number(commitTime.toFixed(2)),
        elapsed: Number((commitTime - startTime).toFixed(2))
    }])
}