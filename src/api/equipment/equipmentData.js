import request from '@/utils/request'

// 查询设备数据列表
export function listEquipmentData(query) {
  return request({
    url: '/equipment/equipmentData/list',
    method: 'get',
    params: query
  })
}

// 查询设备数据详细
export function getEquipmentData(id) {
  return request({
    url: '/equipment/equipmentData/' + id,
    method: 'get'
  })
}

// 新增设备数据
export function addEquipmentData(data) {
  return request({
    url: '/equipment/equipmentData',
    method: 'post',
    data: data
  })
}

// 修改设备数据
export function updateEquipmentData(data) {
  return request({
    url: '/equipment/equipmentData',
    method: 'put',
    data: data
  })
}

// 删除设备数据
export function delEquipmentData(id) {
  return request({
    url: '/equipment/equipmentData/' + id,
    method: 'delete'
  })
}
