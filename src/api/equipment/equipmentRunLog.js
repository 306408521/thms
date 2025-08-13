import request from '@/utils/request'

// 查询运行记录列表
export function listEquipmentRunLog(query) {
  return request({
    url: '/equipment/equipmentRunLog/list',
    method: 'get',
    params: query
  })
}

// 查询运行记录详细
export function getEquipmentRunLog(id) {
  return request({
    url: '/equipment/equipmentRunLog/' + id,
    method: 'get'
  })
}

// 新增运行记录
export function addEquipmentRunLog(data) {
  return request({
    url: '/equipment/equipmentRunLog',
    method: 'post',
    data: data
  })
}

// 修改运行记录
export function updateEquipmentRunLog(data) {
  return request({
    url: '/equipment/equipmentRunLog',
    method: 'put',
    data: data
  })
}

// 删除运行记录
export function delEquipmentRunLog(id) {
  return request({
    url: '/equipment/equipmentRunLog/' + id,
    method: 'delete'
  })
}
