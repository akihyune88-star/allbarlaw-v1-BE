const ExcelJs = require('exceljs')
const { BadRequestError } = require('./http.exception')

const isNumber = num => {
  const isNum = typeof num === 'number'
  const isNaN = Number.isNaN(+num)

  return !!(isNum && !isNaN)
}

const getExcelData = async (page, path) => {
  const workbook = new ExcelJs.Workbook()
  await workbook.xlsx.readFile(path)
  const worksheet = workbook.getWorksheet(page)
  const rows = []
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber !== 1) {
      rows.push(row.values)
    }
  })
  return rows
}

const filterEmpty = excelData => {
  return excelData.filter(v => isNumber(v[2]) && v[3])
}

const mapNamesToIds = (excelData, categoriesData) => {
  const errors = []
  const mappedExcelData = excelData.map(data => {
    const category = categoriesData.find(v => v.categoryName === data[3].trim())
    if (!category) {
      // return `${data[3]} 카테고리가 존재하지 않습니다.`
      // throw new BadRequestError(`${data[3]} 카테고리가 존재하지 않습니다.`)
      errors.push(`No. ${data[2]} : ${data[3]} 카테고리가 존재하지 않습니다.`)
    }
    const subcategory = category?.Subcategories?.find(v => v.subcategoryName === data[4].trim())

    if (!subcategory) {
      // return `${data[3]} 카테고리에 ${data[4]} 서브카테고리가 존재하지 않습니다.`
      // throw new BadRequestError(`${data[3]} 카테고리에 ${data[4]} 서브카테고리가 존재하지 않습니다.`)
      errors.push(`No. ${data[2]} : ${data[3]} 카테고리에 ${data[4]} 서브카테고리가 존재하지 않습니다.`)
    }

    data[3] = category?.id
    data[4] = subcategory?.id
    data[5] = data[5] === '인증'

    return data
  })

  const uniqueErrors = [...new Set(errors)]
  if (errors.length) throw new BadRequestError(uniqueErrors.join('\n'))

  return mappedExcelData
}

const converToObjectsArray = (type, mappedExcelData) => {
  if (type === 'blog') {
    const objectsArray = mappedExcelData.map(v => ({
      // categoryId: v[3],
      subcategoryId: v[4],
      isCertified: v[5],
      source: v[6],
      lawfirmName: v[7],
      lawyerName: v[8],
      lawyerEmail: v[9],
      ...(v[10] && { lawyerContact: `${v[10]}-${v[11]}-${v[12]}` }),
      title: v[13],
      tags: v[15] ? v[15].split(',') : [],
    }))

    return objectsArray
  }

  if (type === 'video') {
    const objectsArray = mappedExcelData.map(v => ({
      // categoryId: v[3],
      subcategoryId: v[4],
      isCertified: v[5],
      title: v[6],
      source: v[7],
      channelSource: v[8],
      lawfirmName: v[9],
      lawyerName: v[10],
      lawyerEmail: v[11],
      ...(v[11] && { lawyerContact: `${v[12]}-${v[13]}-${v[14]}` }),
      tags: v[15] ? v[15].split(',') : [],
    }))

    return objectsArray
  }
}

const getExcelDataAndMapNamesToIds = async (type, page, path, categoriesData) => {
  const excelData = await getExcelData(page, path)
  const filteredExcelData = filterEmpty(excelData.slice(3))
  const mappedExcelData = mapNamesToIds(filteredExcelData, categoriesData)
  return converToObjectsArray(type, mappedExcelData)
}

const getCategoriesFromExcel = async (page, path) => {
  const excelData = await getExcelData(page, path)
  return excelData.slice(1)
}

module.exports = { getExcelDataAndMapNamesToIds, getCategoriesFromExcel }
