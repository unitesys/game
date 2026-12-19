const tools = document.querySelector('.tools');
const statusText = tools.querySelector('output');
const address = tools.querySelector('input');
const url = document.querySelector('link[rel="canonical"]').href;
tools.hidden = false;
async function copyLink() {
  try {
    await navigator.clipboard.writeText(url);
    address.hidden = true;
    statusText.textContent = '已複製遊戲館連結';
  } catch {
    address.hidden = false;
    address.value = url;
    address.select();
    statusText.textContent = '請手動複製上方網址';
  }
}
document.querySelector('#copy').onclick = copyLink;
if (navigator.share) {
  const share = document.querySelector('#share');
  share.hidden = false;
  share.onclick = async () => {
    statusText.textContent = '';
    try {
      await navigator.share({title: document.title, text: '今天想開哪間店？來玩小當家！', url});
    } catch (error) {
      if (error.name !== 'AbortError') await copyLink();
    }
  };
}
