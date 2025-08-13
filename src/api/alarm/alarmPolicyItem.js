import request from '@/utils/request'

// 查询报警策略项列表
export function listAlarmPolicyItem(query) {
  return request({
    url: '/alarm/alarmPolicyItem/list',
    method: 'get',
    params: query
  })
}

// 查询报警策略项详细
export function getAlarmPolicyItem(id) {
  return request({
    url: '/alarm/alarmPolicyItem/' + id,
    method: 'get'
  })
}

// 新增报警策略项
export function addAlarmPolicyItem(data) {
  return request({
    url: '/alarm/alarmPolicyItem',
    method: 'post',
    data: data
  })
}

// 修改报警策略项
export function updateAlarmPolicyItem(data) {
  return request({
    url: '/alarm/alarmPolicyItem',
    method: 'put',
    data: data
  })
}

// 删除报警策略项
export function delAlarmPolicyItem(id) {
  return request({
    url: '/alarm/alarmPolicyItem/' + id,
    method: 'delete'
  })
}
