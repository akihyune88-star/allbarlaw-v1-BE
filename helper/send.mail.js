//* external
require('dotenv').config()
const nodemailer = require('nodemailer')

//* internal

const sendResetPassword = (newPassword, email) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL,
        pass: process.env.GOOGLE_APP_PASSWORD,
      },
    })

    const mailOptions = {
      from: process.env.GMAIL,
      to: email,
      subject: '[올바로] 비밀번호 재설정 안내',
      html: `
      <h1>비밀번호 재설정 안내</h1>
      <p>새 비밀번호 : ${newPassword}</p>
      <p>로그인 후 비밀번호를 변경해주세요.</p>
      <p>감사합니다.</p>
      `,
    }

    transporter.sendMail(mailOptions, error => {
      if (error) {
        console.error(error)
      } else {
        console.log('Email sent')
      }
    })
  } catch (err) {
    console.error(err)
  }
}

module.exports = sendResetPassword
