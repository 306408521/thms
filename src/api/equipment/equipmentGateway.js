import request from '@/utils/request'

// 查询设备网关列表
export function listEquipmentGateway(query) {
  return request({
    url: '/equipment/equipmentGateway/list',
    method: 'get',
    params: query
  })
}

// 查询设备网关详细
export function getEquipmentGateway(id) {
  return request({
    url: '/equipment/equipmentGateway/' + id,
    method: 'get'
  })
}

// 新增设备网关
export function addEquipmentGateway(data) {
  return request({
    url: '/equipment/equipmentGateway',
    method: 'post',
    data: data
  })
}

// 修改设备网关
export function updateEquipmentGateway(data) {
  return request({
    url: '/equipment/equipmentGateway',
    method: 'put',
    data: data
  })
}

// 删除设备网关
export function delEquipmentGateway(id) {
  return request({
    url: '/equipment/equipmentGateway/' + id,
    method: 'delete'
  })
}
//下发配置
export function submitConfig(data)
{
  return request({
    url: '/equipment/equipmentGateway/submitConfig',
    method: 'post',
    data: data
  })
}
