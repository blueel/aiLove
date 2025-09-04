#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 确保脚本在项目根目录运行
process.chdir(path.resolve(__dirname));

function runCommand(command) {
  console.log(`执行: ${command}`);
  try {
    const output = execSync(command, { stdio: 'inherit', encoding: 'utf8' });
    return { success: true, output };
  } catch (error) {
    console.error(`命令执行失败: ${error.message}`);
    return { success: false, error: error.message };
  }
}

function setupGitHubRemote(repoUrl) {
  console.log(`设置GitHub远程仓库: ${repoUrl}`);
  
  // 检查远程仓库是否已设置
  try {
    const remotes = execSync('git remote -v', { encoding: 'utf8' });
    if (remotes.includes('origin')) {
      console.log('发现已存在的origin远程仓库，尝试更新...');
      const result = runCommand(`git remote set-url origin ${repoUrl}`);
      if (result.success) {
        console.log('远程仓库URL已更新');
        return true;
      } else {
        console.log('更新远程仓库失败');
        return false;
      }
    }
  } catch (error) {
    // 忽略错误，继续创建新的远程仓库
  }
  
  // 创建新的远程仓库连接
  const result = runCommand(`git remote add origin ${repoUrl}`);
  if (result.success) {
    console.log('GitHub远程仓库设置成功');
    return true;
  }
  return false;
}

function syncToGitHub(commitMessage = '自动同步到GitHub') {
  console.log('开始同步到GitHub...');
  
  // 检查远程仓库是否已配置
  try {
    const remotes = execSync('git remote -v', { encoding: 'utf8' });
    if (!remotes.includes('origin')) {
      console.error('未配置GitHub远程仓库，请先运行setupGitHubRemote命令');
      return false;
    }
  } catch (error) {
    console.error('Git环境未就绪');
    return false;
  }
  
  // 执行git add .
  const addResult = runCommand('git add .');
  if (!addResult.success) return false;
  
  // 执行git commit
  let commitResult;
  try {
    // 尝试commit，如果没有更改则忽略错误
    commitResult = runCommand(`git commit -m "${commitMessage}"`);
  } catch (error) {
    if (error.message.includes('nothing to commit')) {
      console.log('没有需要提交的更改');
      commitResult = { success: true };
    } else {
      return false;
    }
  }
  
  if (!commitResult.success) return false;
  
  // 执行git push
  const pushResult = runCommand('git push -u origin main');
  if (pushResult.success) {
    console.log('成功同步到GitHub！');
    return true;
  } else {
    // 如果是因为分支不存在，尝试创建分支
    if (pushResult.error.includes('rejected') || pushResult.error.includes('does not exist')) {
      console.log('尝试创建并推送main分支...');
      const pushBranchResult = runCommand('git push -u origin HEAD:main');
      if (pushBranchResult.success) {
        console.log('成功同步到GitHub！');
        return true;
      }
    }
    return false;
  }
}

// 命令行参数处理
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('GitHub同步工具');
  console.log('用法:');
  console.log('  node github-sync.js setup <repo-url>  - 设置GitHub远程仓库');
  console.log('  node github-sync.js sync [commit-message] - 同步到GitHub');
  process.exit(0);
}

const command = args[0];
switch (command) {
  case 'setup':
    if (args.length < 2) {
      console.error('请提供GitHub仓库URL');
      process.exit(1);
    }
    setupGitHubRemote(args[1]);
    break;
  case 'sync':
    syncToGitHub(args[1]);
    break;
  default:
    console.error('未知命令');
    process.exit(1);
}

// 导出函数以便被其他模块使用
module.exports = {
  setupGitHubRemote,
  syncToGitHub
};