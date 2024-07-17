/* eslint-disable camelcase */
const admin_auth_initialize = require('./admin/auth/initialize')
const admin_auth_login = require('./admin/auth/login')
const admin_auth_signup = require('./admin/auth/signup')
const admin_categories = require('./admin/categories/categories')
const admin_users = require('./admin/users/users')
const admin_cases_video = require('./admin/cases/video')
const admin_cases_video_channel = require('./admin/cases/video/channel')
const admin_cases_blog_ai = require('./admin/cases/blog/ai')
const admin_cases_blog = require('./admin/cases/blog')
const admin_cases_blog_pick = require('./admin/cases/blog/pick')
const admin_cases_video_pick = require('./admin/cases/video/pick')
const admin_password = require('./admin/password')
const admin_users_password_reset = require('./admin/users/password/reset')
const admin_cases_blog_order = require('./admin/cases/blog/order')
const admin_cases_video_order = require('./admin/cases/video/order')
const admin_cases_video_pick_order = require('./admin/cases/video/pick/order')
const admin_cases_blog_pick_order = require('./admin/cases/blog/pick/order')
const admin_ads = require('./admin/ads')
const admin_categories_list = require('./admin/categories/list')
const admin_cases_subcategoryId_blog_list = require('./admin/cases/blog/list')
const admin_cases_subcategoryId_video_list = require('./admin/cases/video/list')
const admin_cases_blog_remove = require('./admin/cases/blog/remove')
const admin_cases_video_remove = require('./admin/cases/video/remove')
const admin_cases_blog_summarize = require('./admin/cases/blog/summarize')
const admin_cases_main_legal = require('./admin/cases/main/legal')
const admin_cases_main_blog = require('./admin/cases/main/blog')
const admin_cases_main_video = require('./admin/cases/main/video')
const admin_cases_blog_bulk = require('./admin/cases/blog/bulk')
const admin_cases_video_bulk = require('./admin/cases/video/bulk')
const admin_categories_bulk = require('./admin/categories/bulk')
const admin_analytics = require('./admin/analytics')

const categories_blog = require('./categories/blog')
const categories_video = require('./categories/video')
const categories_blog_recommended = require('./categories/blog/recommended')
const categories_video_recommended = require('./categories/video/recommended')
const cases_blog = require('./cases/blog')
const cases_video = require('./cases/video')
const cases_blog_blogCaseId_like = require('./cases/blog/blogCaseId/like')
const cases_video_videoCaseId_like = require('./cases/video/videoCaseId/like')
const cases_search = require('./cases/search')

const initialize = require('./initialize')

module.exports = {
  ...admin_auth_initialize,
  ...admin_auth_login,
  ...admin_auth_signup,
  ...admin_categories,
  ...admin_users,
  ...admin_cases_video,
  ...admin_cases_video_channel,
  ...admin_cases_blog_ai,
  ...admin_cases_blog,
  ...admin_cases_blog_pick,
  ...admin_cases_video_pick,
  ...categories_blog,
  ...categories_video,
  ...cases_blog,
  ...cases_video,
  ...cases_blog_blogCaseId_like,
  ...cases_video_videoCaseId_like,
  ...cases_search,
  ...admin_password,
  ...admin_users_password_reset,
  ...admin_cases_blog_order,
  ...admin_cases_video_order,
  ...admin_cases_video_pick_order,
  ...admin_cases_blog_pick_order,
  ...admin_ads,
  ...admin_categories_list,
  ...admin_cases_subcategoryId_blog_list,
  ...admin_cases_subcategoryId_video_list,
  ...admin_cases_blog_remove,
  ...admin_cases_video_remove,
  ...initialize,
  ...admin_cases_blog_summarize,
  ...admin_cases_main_legal,
  ...admin_cases_main_blog,
  ...admin_cases_main_video,
  ...admin_cases_blog_bulk,
  ...admin_cases_video_bulk,
  ...admin_categories_bulk,
  ...admin_analytics,
  ...categories_blog_recommended,
  ...categories_video_recommended,
}
