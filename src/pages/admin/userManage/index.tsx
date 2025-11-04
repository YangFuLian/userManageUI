import { EllipsisOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable, TableDropdown } from '@ant-design/pro-components';
import { Button, Dropdown, Space, Tag } from 'antd';
import { useRef } from 'react';
import request from 'umi-request';
import {getUserList} from "@/services/ant-design-pro/api";
import { Image } from "antd";
import {ABNORMAL_USER, ADMIN_USER, GENDER_MAN, GENDER_WOMEN, NORMAL_USER, ORDINARY_USER} from "@/constants";

// @ts-ignore
const columns: ProColumns<API.CurrentUser>[] = [
  {
    dataIndex: 'id',
    width: 48,
    align: "center",
  },
  {
    title: '用户名',
    dataIndex: 'userName',
    align: "center",
    copyable: true,
  },
  {
    title: '账号',
    align: "center",
    dataIndex: 'userAccount',
  },
  {
    title: '头像',
    dataIndex: 'avatarUrl',
    align: "center",
    ellipsis: true,
    render: (_, record) => (
      <div>
        <Image src={ record.avatarUrl } width={ 60 } height={ 60 }/>
      </div>
    ),
  },

  {
    title: '性别',
    align: "center",
    dataIndex: 'gender',
    valueType: 'select',
    valueEnum: {
      [GENDER_MAN]: {text: '男'},
      [GENDER_WOMEN]: {
        text: '女',
      },
    },
  },
  {
    title: '电话',
    align: "center",
    dataIndex: 'phone',
  },
  {
    title: '邮箱',
    align: "center",
    dataIndex: 'email',
  },
  {
    title: '状态',
    align: "center",
    dataIndex: 'userStatus',
    valueType: 'select',
    valueEnum: {
      [NORMAL_USER]: {text: '正常', status: 'Success'},
      [ABNORMAL_USER]: {
        text: '锁定',
        status: 'Error',
      },
    },
  },
  {
    title: '角色',
    align: "center",
    dataIndex: 'authority',
    valueType: 'select',
    valueEnum: {
      [ORDINARY_USER]: {text: '普通用户', status: 'Default'},
      [ADMIN_USER]: {
        text: '管理员',
        status: 'Success',
      },
    },
  },

  {
    title: '创建时间',
    align: "center",
    dataIndex: 'createTime',
    valueType: 'dateTime',
  },
];

export default () => {
  const actionRef = useRef<ActionType>();
  return (
    <ProTable<API.CurrentUser>
      columns={columns}
      actionRef={actionRef}
      cardBordered
      request={async (params, sort, filter) => {
        console.log(sort, filter);
        const userList = await getUserList();
        return {
          data: userList,
        }
      }}
      editable={{
        type: 'multiple',
      }}
      columnsState={{
        persistenceKey: 'pro-table-singe-demos',
        persistenceType: 'localStorage',
        defaultValue: {
          option: { fixed: 'right', disable: true },
        },
        onChange(value) {
          console.log('value: ', value);
        },
      }}
      rowKey="id"
      search={{
        labelWidth: 'auto',
      }}
      options={{
        setting: {
          listsHeight: 400,
        },
      }}
      form={{
        // 由于配置了 transform，提交的参数与定义的不同这里需要转化一下
        syncToUrl: (values, type) => {
          if (type === 'get') {
            return {
              ...values,
              created_at: [values.startTime, values.endTime],
            };
          }
          return values;
        },
      }}
      pagination={{
        pageSize: 5,
        onChange: (page) => console.log(page),
      }}
      dateFormatter="string"
      headerTitle="高级表格"
    />
  );
};
