export const onlyText = (
    _string: string,
    limit: number | null = null
): string => {
    let result = _string
        .replace(/<[^>]+>/g, '')
        .replace(/&[^;]+./g, ' ')
        .replace(/[\s\r\n]+/g, ' ')
        .trim()

    if (limit && result.length > limit) {
        result = result.slice(0, limit) + '...'
    }

    return result
}