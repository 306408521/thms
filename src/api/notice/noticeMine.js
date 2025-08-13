import request from '@/utils/request'

// 查询我的通知列表
export function listNoticeMine(query) {
  return request({
    url: '/notice/noticeMine/list',
    method: 'get',
    params: query
  })
}

// 查询我的通知详细
export function getNoticeMine(id) {
  return request({
    url: '/notice/noticeMine/' + id,
    method: 'get'
  })
}

// 新增我的通知
export function addNoticeMine(data) {
  return request({
    url: '/notice/noticeMine',
    method: 'post',
    data: data
  })
}

// 修改我的通知
export function updateNoticeMine(data) {
  return request({
    url: '/notice/noticeMine',
    method: 'put',
    data: data
  })
}

// 删除我的通知
export function delNoticeMine(id) {
  return request({
    url: '/notice/noticeMine/' + id,
    method: 'delete'
  })
}
