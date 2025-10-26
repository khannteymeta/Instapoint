import { useEffect } from 'react'

import { usePrevious } from 'ahooks'
import { isEqual } from '@/lib/utils'

const useOnValueChange: <T>(callBack: (data: T) => void, data: T) => void = (
    callBack,
    data,
) => {
    const prevData = usePrevious(data)
    useEffect(() => {
        const result = !isEqual(data, prevData)

        if (result) {
            callBack(data)
        }
    }, [data, prevData])
}

export default useOnValueChange
