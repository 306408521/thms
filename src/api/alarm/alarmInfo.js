import request from '@/utils/request'

// 查询报警信息列表
export function listAlarmInfo(query) {
  return request({
    url: '/alarm/alarmInfo/list',
    method: 'get',
    params: query
  })
}

// 查询报警信息详细
export function getAlarmInfo(id) {
  return request({
    url: '/alarm/alarmInfo/' + id,
    method: 'get'
  })
}

// 新增报警信息
export function addAlarmInfo(data) {
  return request({
    url: '/alarm/alarmInfo',
    method: 'post',
    data: data
  })
}

// 修改报警信息
export function updateAlarmInfo(data) {
  return request({
    url: '/alarm/alarmInfo',
    method: 'put',
    data: data
  })
}

// 删除报警信息
export function delAlarmInfo(id) {
  return request({
    url: '/alarm/alarmInfo/' + id,
    method: 'delete'
  })
}
