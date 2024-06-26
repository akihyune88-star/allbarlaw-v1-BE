# 베이스 이미지 선택 (여기서는 Node.js LTS 버전을 사용합니다)
FROM node:lts

# 애플리케이션 디렉토리 생성
WORKDIR /app

# 애플리케이션 종속성 설치
COPY package*.json ./
RUN npm install

# 애플리케이션 소스 코드 복사
COPY . .

# 애플리케이션이 사용할 포트 설정
EXPOSE 3000

# 애플리케이션 시작 명령어
CMD ["node", "server.js"]