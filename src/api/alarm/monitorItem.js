import request from '@/utils/request'

// 查询监控项列表
export function listMonitorItem(query) {
  return request({
    url: '/alarm/monitorItem/list',
    method: 'get',
    params: query
  })
}

// 查询监控项详细
export function getMonitorItem(id) {
  return request({
    url: '/alarm/monitorItem/' + id,
    method: 'get'
  })
}

// 新增监控项
export function addMonitorItem(data) {
  return request({
    url: '/alarm/monitorItem',
    method: 'post',
    data: data
  })
}

// 修改监控项
export function updateMonitorItem(data) {
  return request({
    url: '/alarm/monitorItem',
    method: 'put',
    data: data
  })
}

// 删除监控项
export function delMonitorItem(id) {
  return request({
    url: '/alarm/monitorItem/' + id,
    method: 'delete'
  })
}
