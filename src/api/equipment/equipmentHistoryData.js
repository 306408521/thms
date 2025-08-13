import request from '@/utils/request'

// 查询设备数据列表
export function listEquipmentHistoryData(query) {
  return request({
    url: '/equipment/equipmentHistoryData/list',
    method: 'get',
    params: query
  })
}

// 查询设备数据详细
export function getEquipmentHistoryData(id) {
  return request({
    url: '/equipment/equipmentHistoryData/' + id,
    method: 'get'
  })
}

// 新增设备数据
export function addEquipmentHistoryData(data) {
  return request({
    url: '/equipment/equipmentHistoryData',
    method: 'post',
    data: data
  })
}

// 修改设备数据
export function updateEquipmentHistoryData(data) {
  return request({
    url: '/equipment/equipmentHistoryData',
    method: 'put',
    data: data
  })
}

// 删除设备数据
export function delEquipmentHistoryData(id) {
  return request({
    url: '/equipment/equipmentHistoryData/' + id,
    method: 'delete'
  })
}
