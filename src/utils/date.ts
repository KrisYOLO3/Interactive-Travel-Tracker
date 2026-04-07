const formateDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
})

const formateDateWithWeekDay = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    weekday: 'long'
})

export  function dateFormatter(date?: string){
    if (!date) return
    return formateDate.format(new Date(date))
}

export  function dateFormatterWithWeekday(date?:string){
    if (!date) return
    return formateDateWithWeekDay.format(new Date(date))
}