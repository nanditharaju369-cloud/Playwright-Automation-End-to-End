const excelJS=require('exceljs')
import {test, expect} from '@playwright/test'

//WRITE
async function writeexcelTest(searchtext,replacetext) 

{

const workbook=new excelJS.Workbook()
await workbook.xlsx.readFile("C:/Users/Nanditha/Downloads/download.xlsx")//handling asynch or u can use await but need to create function for that
const worksheet=workbook.getWorksheet('Sheet1')
   const output=await readexcel(worksheet,searchtext) 
const cell=worksheet.getCell(output.row,output.column)
cell.value=replacetext//Replacing the cell value
workbook.xlsx.writeFile("C:/Users/Nanditha/Downloads/download.xlsx")
}

//READ
async function readexcel(worksheet,searchtext) {
    let output={row:-1,column:-1}
    worksheet.eachRow((row,rownumber)=>
{
row.eachCell( (cell,cellnumber)=>

{
if(cell.value===searchtext)
{
    output.row=rownumber
    output.column=cellnumber
}
})
})

return output
}

//writeexcelTest("Banana","Republic")
test('Upload download excel',async({page})=>
{
 const textSearch = 'Mango';
  const updateValue = 'Nand';
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
const downloadpromise=page.waitForEvent('download')
await page.getByRole('button',{name:'Download'}).click()
await downloadpromise//promise completing
writeexcelTest(textSearch,updateValue)
await page.locator("#fileinput").click()
await page.locator("#fileinput").setInputFiles("C:/Users/Nanditha/Downloads/download.xlsx")

  const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);

}





)
