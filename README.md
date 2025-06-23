# Nothing Account Frontend

一个基于 Eleventy 和 Webpack 构建的用户认证系统前端项目，支持用户注册、登录、密码管理等功能。

## 项目概述

这是 Nothing Technology 的账户系统前端，提供了完整的用户身份验证流程，包括登录、注册、密码重置、用户名设置、头像设置等功能。项目采用现代化的前端工具链，支持多语言国际化。

## 功能特性

- 🔐 **用户认证系统**
  - 用户登录（支持邮箱验证码登录）
  - 用户注册
  - 社交登录集成
  - JWT Token 管理
  - Multipass 令牌支持

- 🔑 **密码管理**
  - 忘记密码
  - 重置密码
  - 修改密码

- 👤 **用户资料管理**
  - 设置用户名
  - 设置头像
  - 邀请码系统

- 🌐 **多平台支持**
  - Web3 钱包集成
  - 商城系统集成
  - 论坛系统集成
  - 多语言支持 (英文/中文)

- 🎨 **现代化 UI/UX**
  - 响应式设计
  - Bootstrap 5 集成
  - 自定义样式系统

## 技术栈

### 核心框架
- **[Eleventy](https://www.11ty.dev/)** - 静态站点生成器
- **[Webpack 5](https://webpack.js.org/)** - 模块打包工具
- **[Handlebars](https://handlebarsjs.com/)** - 模板引擎
- **[Liquid](https://liquidjs.com/)** - 模板引擎

### 前端技术
- **JavaScript (ES6+)** - 核心逻辑
- **TypeScript** - 类型安全
- **Sass/SCSS** - 样式预处理器
- **PostCSS** - CSS 后处理器
- **Bootstrap 5** - UI 框架

### 构建工具
- **Webpack** - 资源打包
- **Yarn** - 包管理器
- **PostCSS** - CSS 优化
- **Autoprefixer** - 浏览器兼容性

### 第三方库
- **Hogan.js** - 模板渲染
- **Pristine.js** - 表单验证
- **js-cookie** - Cookie 管理
- **Lodash** - 工具库
- **Popper.js** - 弹窗定位

## 项目结构

```
src/
├── views/                  # 页面视图
│   ├── login/             # 登录页面
│   ├── register/          # 注册页面
│   ├── forgot-pwd/        # 忘记密码
│   ├── reset-pwd/         # 重置密码
│   ├── set-pwd/           # 设置密码
│   ├── set-username/      # 设置用户名
│   ├── set-avatar/        # 设置头像
│   ├── social-login/      # 社交登录
│   ├── verify/            # 验证页面
│   ├── logout/            # 登出页面
│   └── invitation-code/   # 邀请码
├── scripts/               # JavaScript 模块
│   ├── form.js           # 表单处理
│   ├── helpers.js        # 工具函数
│   ├── validate.js       # 验证逻辑
│   ├── pristine.js       # 表单验证库
│   └── vendor/           # 第三方库
├── styles/               # 样式文件
├── assets/               # 静态资源
├── _layouts/             # 页面布局
├── _includes/            # 可复用组件
├── _data/                # 数据文件
└── _server/              # 服务器配置
```

## 快速开始

### 环境要求

- Node.js 12.20.1+ (推荐使用 Volta 管理)
- Yarn 包管理器

### 安装依赖

```bash
yarn install
```

### 环境配置

创建 `.env` 文件并配置以下环境变量：

```env
CTFL_SPACE=your_contentful_space_id
CTFL_ACCESSTOKEN=your_contentful_access_token
```

### 开发模式

```bash
yarn develop
```

这将启动：
- Eleventy 开发服务器 (端口 8081)
- Webpack 热重载
- 文件监听和自动刷新

### 生产构建

```bash
yarn build
```

构建文件将输出到 `_site/` 目录。

## 核心功能说明

### 用户认证流程

1. **Token 验证**: 检查用户是否已登录
2. **登录表单**: 支持邮箱密码登录和验证码登录
3. **重定向处理**: 根据来源参数跳转到相应平台
4. **多平台集成**: 
   - `store`: 商城系统 (使用 Multipass)
   - `forum`: 论坛系统 (支持验证码)
   - `web3`: Web3 应用 (使用 Web3Token)

### 表单验证

使用 Pristine.js 库进行客户端表单验证：
- 实时验证
- 自定义错误消息
- 多语言错误提示

### Cookie 管理

- `login_token`: JWT 认证令牌
- `mtp`: Multipass 令牌 (商城使用)
- `web3_token`: Web3 认证令牌

## 开发指南

### 添加新页面

1. 在 `src/views/` 下创建新文件夹
2. 添加 `index.js` (逻辑) 和 `index.liquid` (模板)
3. Webpack 会自动识别并构建

### 自定义样式

- 在对应页面文件夹中添加 `.scss` 文件
- 使用 Bootstrap 变量和混合器
- 遵循 BEM 命名规范

### API 集成

- 使用 `helpers.js` 中的 `ajax` 函数
- 支持自动 JWT Token 处理
- 统一错误处理机制

## 部署

### 构建优化

生产环境使用 `.eleventy.production.js` 配置：
- CSS/JS 压缩
- 图片优化
- 缓存策略

### CDN 集成

支持静态资源 CDN 部署，配置 `publicPath` 即可。