const {app,BrowserWindow,Menu}=require('electron');const path=require('path');
const URL_='https://darsy-center.pages.dev/';
const offline='data:text/html;charset=utf-8,'+encodeURIComponent('<body style="background:#070d1a;color:#fff;font-family:Tahoma,sans-serif;display:grid;place-items:center;height:100vh;margin:0;text-align:center"><div><h2>سنتر زين</h2><p>تأكد من الاتصال بالإنترنت</p><button onclick="location.href=\''+URL_+'\'" style="padding:12px 24px;border-radius:99px;border:0;font-size:18px;cursor:pointer">إعادة المحاولة</button></div>');
function make(){
 Menu.setApplicationMenu(null);
 const w=new BrowserWindow({width:1366,height:820,minWidth:420,minHeight:600,title:'سنتر زين',backgroundColor:'#070d1a',autoHideMenuBar:true,icon:path.join(__dirname,'icon.png'),webPreferences:{contextIsolation:true}});
 w.webContents.on('did-fail-load',(e,code,d,u,main)=>{if(main&&code!==-3)w.loadURL(offline)});
 w.loadURL(URL_);
}
app.whenReady().then(make);
app.on('window-all-closed',()=>app.quit());
