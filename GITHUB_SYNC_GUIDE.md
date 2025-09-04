# GitHub 自动同步指南

本指南将帮助您设置和使用项目中的GitHub自动同步功能。

## 准备工作

### 1. 获取GitHub个人访问令牌(PAT)

您需要创建一个GitHub个人访问令牌来授权自动同步操作：

1. 登录GitHub账户
2. 点击右上角头像 → `Settings` → `Developer settings` → `Personal access tokens` → `Fine-grained tokens`
3. 点击 `Generate new token`
4. 设置token名称（如"LoveCompanion Sync"）
5. 选择有效期（建议选择"No expiration"或根据需要选择）
6. 在`Repository access`中选择`All repositories`或指定您要同步的仓库
7. 在`Permissions`中，至少选择以下权限：
   - Repository permissions → Contents → Read and write
   - Repository permissions → Metadata → Read-only (默认勾选)
8. 点击底部的`Generate token`按钮
9. **重要**：复制生成的令牌并妥善保存，您将无法再次看到完整的令牌

### 2. 安装Docker（用于MCP服务）

如果您计划使用MCP服务进行更高级的GitHub集成，请确保您已安装Docker：

- Windows: 下载并安装 [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)
- macOS: 下载并安装 [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/)
- Linux: 根据您的发行版安装相应的Docker版本

安装完成后，请确保Docker服务正在运行。

## 使用方法

### 方法一：使用npm脚本（简单快捷）

1. **设置GitHub远程仓库**

   首先，需要将本地仓库与GitHub远程仓库关联：
   
   ```bash
   npm run github:setup https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   ```
   
   请将`https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git`替换为您实际的GitHub仓库URL。

2. **同步代码到GitHub**

   完成设置后，可以随时使用以下命令将代码同步到GitHub：
   
   ```bash
   npm run github:sync "您的提交信息"
   ```
   
   例如：
   ```bash
   npm run github:sync "更新项目功能"
   ```

### 方法二：使用MCP服务（高级集成）

如果您使用支持MCP的IDE（如VS Code 1.99+版本），可以通过MCP配置文件实现更高级的集成：

1. 打开VS Code
2. 按 `Ctrl + Shift + P` 打开命令面板
3. 输入 `Preferences: Open User Settings (JSON)` 并选择
4. 添加以下配置（如果已存在类似配置，请合并）：
   ```json
   "mcp": {
     "inputs": [
       {
         "type": "promptString",
         "id": "github_token",
         "description": "GitHub Personal Access Token",
         "password": true
       },
       {
         "type": "promptString",
         "id": "github_repo_url",
         "description": "GitHub Repository URL",
         "default": ""
       }
     ],
     "servers": {
       "github": {
         "command": "docker",
         "args": [
           "run",
           "-i",
           "--rm",
           "-e",
           "GITHUB_PERSONAL_ACCESS_TOKEN",
           "ghcr.io/github/github-mcp-server"
         ],
         "env": {
           "GITHUB_PERSONAL_ACCESS_TOKEN": "${input:github_token}"
         }
       }
     }
   }
   ```
5. 保存配置后，您可以在VS Code的MCP面板中启动GitHub服务并使用相关功能

## 工作原理

1. `github-sync.js` 脚本负责执行实际的Git命令：
   - `git add .` - 将所有更改添加到暂存区
   - `git commit -m "消息"` - 创建提交
   - `git push` - 将提交推送到GitHub

2. `.vscode/mcp.json` 配置文件定义了MCP服务的设置和可用工具

3. package.json中的快捷命令提供了方便的访问方式

## 注意事项

- 首次同步时，可能需要输入GitHub的用户名和密码/令牌进行身份验证
- 确保您的GitHub个人访问令牌有足够的权限
- 如果使用HTTPS方式连接GitHub，建议配置Git凭据缓存以避免频繁输入密码：
  ```bash
  git config --global credential.helper cache
  git config --global credential.helper 'cache --timeout=3600'
  ```
- 定期更新您的代码并推送到GitHub以确保数据安全

## 故障排除

- 如果遇到`fatal: repository not found`错误，请检查您的仓库URL是否正确，以及您是否有访问权限
- 如果遇到`permission denied`错误，请确认您的个人访问令牌有正确的权限
- 如果同步失败，可以尝试手动执行Git命令进行排错：
  ```bash
  git add .
  git commit -m "测试提交"
  git push origin main
  ```