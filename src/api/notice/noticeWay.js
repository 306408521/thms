import request from '@/utils/request'

// 查询通知方式列表
export function listNoticeWay(query) {
  return request({
    url: '/notice/noticeWay/list',
    method: 'get',
    params: query
  })
}

// 查询通知方式详细
export function getNoticeWay(id) {
  return request({
    url: '/notice/noticeWay/' + id,
    method: 'get'
  })
}

// 新增通知方式
export function addNoticeWay(data) {
  return request({
    url: '/notice/noticeWay',
    method: 'post',
    data: data
  })
}

// 修改通知方式
export function updateNoticeWay(data) {
  return request({
    url: '/notice/noticeWay',
    method: 'put',
    data: data
  })
}

// 删除通知方式
export function delNoticeWay(id) {
  return request({
    url: '/notice/noticeWay/' + id,
    method: 'delete'
  })
}
