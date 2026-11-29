import puppeteer from "puppeteer";

export default async function generatePDF(
  resumeId: number,
  title: string = "Resume",
) {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    console.log("page opened");
    await page.setExtraHTTPHeaders({
      "x-internal-request": process.env.INTERNALREQUESTCODE!,
    });
    await page.setViewport({
      width: 1312,
      height: 0,
    });
    await page.goto(`${process.env.NEXT_PUBLIC_APP_URL!}/preview/${resumeId}`, {
      waitUntil: "networkidle2",
    });
    await page.evaluate((title) => (document.title = title), title);
    const pdfBuffer = await page.pdf({
      path: "resume.pdf",
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });

    await browser.close();
    return pdfBuffer;
  } catch (err) {
    console.log(err);
    throw new Error("Error generating PDF");
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
