import {PageContainer} from '@ant-design/pro-components';
import React from 'react';
import { Outlet } from 'react-router-dom'

const Admin: React.FC = () => {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
};

export default Admin;
