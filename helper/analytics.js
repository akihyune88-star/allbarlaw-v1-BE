const { google } = require('googleapis')
const { default: axios } = require('axios')
const key = require('../analytics.key.json')

const getToken = async () => {
  const client = new google.auth.JWT(
    key.client_email,
    null,
    key.private_key,
    ['https://www.googleapis.com/auth/analytics.readonly'],
    null,
  )

  return client.authorize()
}

const getReport = async (startDate, endDate, token) => {
  const report = await axios.post(
    `https://analyticsdata.googleapis.com/v1beta/properties/${process.env.GOOGLE_ANALYTICS_PROPERTY_ID}:runReport`,
    {
      dimensions: [{ name: 'date' }, { name: 'platform' }],
      metrics: [
        { name: 'activeUsers' },
        { name: 'sessions' },
        { name: 'screenPageViews' },
        { name: 'newUsers' },
        { name: 'averageSessionDuration' },
      ],
      dateRanges: [{ startDate, endDate }],
      keepEmptyRows: true,
    },
    {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
      },
    },
  )

  return report.data
}

const dateRange = (start, end) => {
  const dates = []
  let currentDate = new Date(start)
  const endDate = new Date(end)

  while (currentDate <= endDate) {
    dates.push(currentDate.toISOString().split('T')[0])
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return dates
}

const formatDate = date => {
  return `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`
}

const initiailizeData = (dateList, report) => {
  const initialData = dateList.reduce((acc, date) => {
    acc[date] = {
      activeUsers: 0,
      newUsers: 0,
      screenPageViews: 0,
      sessions: 0,
      averageSessionDuration: 0,
    }
    return acc
  }, {})

  if (report.rows) {
    report.rows.forEach(row => {
      const date = formatDate(row.dimensionValues[0].value)

      initialData[date].activeUsers = +row.metricValues[0].value
      initialData[date].sessions = +row.metricValues[1].value
      initialData[date].screenPageViews = +row.metricValues[2].value
      initialData[date].newUsers = +row.metricValues[3].value
      initialData[date].averageSessionDuration = +row.metricValues[4].value
    })
  }
  return initialData
}

const buildChart = data => {
  const chartData = [
    {
      title: '사용자 수 추이',
      type: 'line',
      series: [
        { name: '활성 사용자 수', type: 'line', data: Object.values(data).map(d => d.activeUsers) },
        {
          name: '신규 사용자 수',
          type: 'line',
          data: Object.values(data).map(d => d.newUsers),
        },
      ],
    },
    {
      title: '세션 수 추이',
      type: 'line',
      series: [{ name: '세션 수', type: 'line', data: Object.values(data).map(d => d.sessions) }],
    },
    {
      title: '페이지 뷰 수 추이',
      type: 'line',
      series: [{ name: '페이지 뷰 수', type: 'line', data: Object.values(data).map(d => d.screenPageViews) }],
    },
  ]

  return chartData
}

const getDashboard = async (startDate, endDate) => {
  const token = await getToken()
  const report = await getReport(startDate, endDate, token)
  const data = initiailizeData(dateRange(startDate, endDate), report)
  const chartData = buildChart(data)

  return { startDate, endDate, chartData }
}

module.exports = { getDashboard }
