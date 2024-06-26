require('dotenv').config()

const cluster = require('cluster')
const os = require('os')
const v8 = require('v8')
const app = require('./app')
const winston = require('./config/winston')

const numCPUs = os.cpus().length

if (cluster.isMaster) {
  winston.info(`마스터 프로세스 ${process.pid} 실행 중`)

  // CPU 코어 수만큼 워커 프로세스 생성
  for (let i = 0; i < 2; i++) {
    cluster.fork()
  }

  cluster.on('exit', (worker, code, signal) => {
    winston.warn(`워커 ${worker.process.pid}가 종료되었습니다. 새 워커를 시작합니다.`)
    cluster.fork()
  })
} else {
  const port = process.env.PORT || 3000

  app.listen(port, '0.0.0.0', () => {
    winston.info(`워커 프로세스 ${process.pid}가 ${port} 포트에서 실행 중입니다.`)
  })
}

// 프로세스 예외 처리
process.on('uncaughtException', error => {
  winston.error('Uncaught Exception:', error)
  // 여기서 정리 작업을 수행한 후 프로세스를 종료할 수 있습니다.
  // process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  winston.error('Unhandled Rejection at:', promise, 'reason:', reason)
  // 여기서 정리 작업을 수행할 수 있습니다.
})

// 메모리 사용량 최적화
v8.setFlagsFromString('--max_old_space_size=512') // 필요에 따라 조정
