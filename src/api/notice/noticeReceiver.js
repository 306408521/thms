import request from '@/utils/request'

// 查询通知接收人列表
export function listNoticeReceiver(query) {
  return request({
    url: '/notice/noticeReceiver/list',
    method: 'get',
    params: query
  })
}

// 查询通知接收人详细
export function getNoticeReceiver(id) {
  return request({
    url: '/notice/noticeReceiver/' + id,
    method: 'get'
  })
}

// 新增通知接收人
export function addNoticeReceiver(data) {
  return request({
    url: '/notice/noticeReceiver',
    method: 'post',
    data: data
  })
}

// 修改通知接收人
export function updateNoticeReceiver(data) {
  return request({
    url: '/notice/noticeReceiver',
    method: 'put',
    data: data
  })
}

// 删除通知接收人
export function delNoticeReceiver(id) {
  return request({
    url: '/notice/noticeReceiver/' + id,
    method: 'delete'
  })
}
