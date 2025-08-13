import request from '@/utils/request'

// 查询通知策略方式列表
export function listNoticePolicyWay(query) {
  return request({
    url: '/notice/noticePolicyWay/list',
    method: 'get',
    params: query
  })
}

// 查询通知策略方式详细
export function getNoticePolicyWay(id) {
  return request({
    url: '/notice/noticePolicyWay/' + id,
    method: 'get'
  })
}

// 新增通知策略方式
export function addNoticePolicyWay(data) {
  return request({
    url: '/notice/noticePolicyWay',
    method: 'post',
    data: data
  })
}

// 修改通知策略方式
export function updateNoticePolicyWay(data) {
  return request({
    url: '/notice/noticePolicyWay',
    method: 'put',
    data: data
  })
}

// 删除通知策略方式
export function delNoticePolicyWay(id) {
  return request({
    url: '/notice/noticePolicyWay/' + id,
    method: 'delete'
  })
}
