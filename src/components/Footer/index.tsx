import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';
import {Github, QQChat, WeChat} from "@/constants";

const Footer: React.FC = () => {
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright="骑猪南下"
      links={[
        {
          key: 'QQChat',
          title: 'QQ',
          href: {QQChat},
          blankTarget: true,
        },
        {
          key: 'WeChat',
          title: '微信',
          href: {WeChat},
          blankTarget: true,
        },
        {
          key: 'Github',
          title: <> <GithubOutlined /> 富廉 Github</>,
          href: {Github},
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
