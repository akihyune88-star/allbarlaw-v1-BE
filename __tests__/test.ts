type Categories = {
  id: number
  categoryName: string
  imgUrl: string
  subcategories: [
    {
      id: number
      categoryId: number
      subcategoryName: string
    },
  ]
}

type BlogCase = {
  id: number
  title: string
  aiContent: string
  originalContent: string
  thumbnail: string
  source: string
  lawfirmName: string
  lawyerName: string
  lawyerEmail: string
  lawyerContact: string
  isCertified: boolean
  isLiked: boolean
  likeCount: number
  viewCount: number
  categoryId: number
  categoryName: string
  subcategoryId: number
  subcategoryName: string
  publishedAt: string
  tags: Array<string>
}

type VideoCase = {
  id: number
  title: string
  thumbnail: string
  source: string
  channelName: string
  handleName: string
  channelDescription: string
  subscriberCount: number
  isCertified: boolean
  isLiked: boolean
  likeCount: number
  viewCount: number
  categoryId: number
  categoryName: string
  subcategoryId: number
  subcategoryName: string
  publishedAt: string
  RecommendedVideoCase: [
    {
      id: number
      title: string
      thumbnail: string
      isLiked: boolean
      likeCount: number
      categoryId: number
      categoryName: string
      subcategoryId: number
      subcategoryName: string
    },
  ]
}

type a = {
  id: 1
  title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례'
  aiContent: 'AI로 요약된 내용이 나옵니다'
  originalContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다'
  thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png'
  source: 'https://blog.naver.com/ffffff/12313123124124'
  lawfirmName: '중완로펌'
  lawyerName: '신중완'
  lawyerEmail: 'f1rstid@gmail.com'
  lawyerContact: '010-1234-5678'
  likesCount: 333
  viewCount: 1234
  categoryId: 1
  categoryName: '재산범죄'
  subcategoryId: 1
  subcategoryName: '횡령/배임'
  isLiked: false
  publishedAt: '2024-03-07T06:18:38.553Z'
  tags: ['경찰', '고소', '공범', '대포통장']
}

type VideoCase2 = {
  id: 1
  title: '제목 1'
  thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
  source: 'https://www.youtube.com/watch?v=zsihnXyBkoY'
  channelName: '중완짱중완'
  handleName: '@jungwan'
  channelDescription: '중완짱중완님의 채널입니다'
  subscriberCount: 7000000000
  isCertified: true
  isLiked: true
  likeCount: 6504000000
  viewCount: 7000000001
  categoryId: 1
  categoryName: '재산범죄'
  subcategoryId: 1
  subcategoryName: '횡령/배임'
  publishedAt: '2024-03-07T06:18:38.553Z'
  RecommendedVideoCase: [
    {
      id: 2
      title: '제목 2'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isLiked: true
      likeCount: 3333
      categoryId: 1
      categoryName: '재산범죄'
      subcategoryId: 2
      subcategoryName: '사기/공갈'
    },
    {
      id: 3
      title: '제목 3'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isLiked: true
      likeCount: 3333
      categoryId: 2
      categoryName: '성범죄'
      subcategoryId: 4
      subcategoryName: '성범죄 소분류 1'
    },
    {
      id: 4
      title: '제목 4'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isLiked: true
      likeCount: 3333
      categoryId: 2
      categoryName: '성범죄'
      subcategoryId: 5
      subcategoryName: '성범죄 소분류 2'
    },
  ]
}

type Category = {
  id: 1
  categoryName: '재산범죄'
  imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1709883113360_iptime1.png'
  tags: ['사기', '공범', '협박']
  Subcategories: [
    {
      id: 1
      subcategoryName: '횡령/배임'
      categoryId: 1
    },
    {
      id: 2
      subcategoryName: '사기/공갈'
      categoryId: 1
    },
    {
      id: 3
      subcategoryName: '기타 재산범죄'
      categoryId: 1
    },
  ]
}

type Subcategory = {
  id: 1
  subCategoryName: '횡령/배임'
  tags: ['사기', '협박', '태그1', '태그2', '태그3']
  videoCases: [
    {
      id: 1
      title: '제목 1'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isCertified: true
      isLiked: true
      likeCount: 6504000000
      viewCount: 7000000001
      categoryId: 1
      categoryName: '재산범죄'
      subcategoryId: 1
      subcategoryName: '횡령/배임'
      publishedAt: '2024-03-07T06:18:38.553Z'
    },
    {
      id: 2
      title: '제목 2'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isCertified: true
      isLiked: true
      likeCount: 6504000000
      viewCount: 7000000001
      categoryId: 1
      categoryName: '재산범죄'
      subcategoryId: 1
      subcategoryName: '횡령/배임'
      publishedAt: '2024-03-07T06:18:38.553Z'
    },
    {
      id: 3
      title: '제목 3'
      thumbnail: 'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ'
      isCertified: true
      isLiked: true
      likeCount: 6504000000
      viewCount: 7000000001
      categoryId: 1
      categoryName: '재산범죄'
      subcategoryId: 1
      subcategoryName: '횡령/배임'
      publishedAt: '2024-03-07T06:18:38.553Z'
    },
  ]
}
