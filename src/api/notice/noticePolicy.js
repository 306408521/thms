import request from '@/utils/request'

// 查询通知策略列表
export function listNoticePolicy(query) {
  return request({
    url: '/notice/noticePolicy/list',
    method: 'get',
    params: query
  })
}

// 查询通知策略详细
export function getNoticePolicy(id) {
  return request({
    url: '/notice/noticePolicy/' + id,
    method: 'get'
  })
}

// 新增通知策略
export function addNoticePolicy(data) {
  return request({
    url: '/notice/noticePolicy',
    method: 'post',
    data: data
  })
}

// 修改通知策略
export function updateNoticePolicy(data) {
  return request({
    url: '/notice/noticePolicy',
    method: 'put',
    data: data
  })
}

// 删除通知策略
export function delNoticePolicy(id) {
  return request({
    url: '/notice/noticePolicy/' + id,
    method: 'delete'
  })
}
