import request from '@/utils/request'

// 查询通知策略接收人列表
export function listNoticePolicyReceiver(query) {
  return request({
    url: '/notice/noticePolicyReceiver/list',
    method: 'get',
    params: query
  })
}

// 查询通知策略接收人详细
export function getNoticePolicyReceiver(id) {
  return request({
    url: '/notice/noticePolicyReceiver/' + id,
    method: 'get'
  })
}

// 新增通知策略接收人
export function addNoticePolicyReceiver(data) {
  return request({
    url: '/notice/noticePolicyReceiver',
    method: 'post',
    data: data
  })
}

// 修改通知策略接收人
export function updateNoticePolicyReceiver(data) {
  return request({
    url: '/notice/noticePolicyReceiver',
    method: 'put',
    data: data
  })
}

// 删除通知策略接收人
export function delNoticePolicyReceiver(id) {
  return request({
    url: '/notice/noticePolicyReceiver/' + id,
    method: 'delete'
  })
}
