import request from '@/utils/request'

// 查询报警策略列表
export function listAlarmPolicy(query) {
  return request({
    url: '/alarm/alarmPolicy/list',
    method: 'get',
    params: query
  })
}

// 查询报警策略详细
export function getAlarmPolicy(id) {
  return request({
    url: '/alarm/alarmPolicy/' + id,
    method: 'get'
  })
}

// 新增报警策略
export function addAlarmPolicy(data) {
  return request({
    url: '/alarm/alarmPolicy',
    method: 'post',
    data: data
  })
}

// 修改报警策略
export function updateAlarmPolicy(data) {
  return request({
    url: '/alarm/alarmPolicy',
    method: 'put',
    data: data
  })
}

// 删除报警策略
export function delAlarmPolicy(id) {
  return request({
    url: '/alarm/alarmPolicy/' + id,
    method: 'delete'
  })
}
