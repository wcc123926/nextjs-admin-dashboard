const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;

const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/verify-notifications.html' : req.url;
  filePath = path.join(__dirname, filePath);

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
  }[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404);
        res.end('File not found');
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + error.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  通知系统验证页面已启动`);
  console.log(`========================================`);
  console.log(`\n  访问地址: http://localhost:${PORT}`);
  console.log(`\n  测试要点：`);
  console.log(`  1. 点击右上角铃铛图标打开通知下拉`);
  console.log(`  2. 使用右下角控制面板调整测试参数`);
  console.log(`  3. 切换到"对比视图"测试状态联动`);
  console.log(`  4. 调整浏览器宽度测试移动端布局`);
  console.log(`\n========================================\n`);
});
