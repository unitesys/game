const tools = document.querySelector('.tools');
const statusText = tools.querySelector('output');
const address = tools.querySelector('input');
const url = document.querySelector('link[rel="canonical"]').href;
// 本機預覽時直接分享三款遊戲，網站發布後再使用入口網址。
const localGames = tools.hasAttribute('data-local-games') && location.protocol === 'file:';
const links = localGames ? Array.from(document.querySelectorAll('article a'), a => a.href).join('  ') : url;
if (localGames) document.querySelector('#copy').textContent = '複製三款遊戲連結';
tools.hidden = false;
async function copyLink() {
  try {
    await navigator.clipboard.writeText(links);
    address.hidden = true;
    statusText.textContent = localGames ? '已複製三款遊戲連結' : '已複製遊戲館連結';
  } catch {
    address.hidden = false;
    address.value = links;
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
      await navigator.share(localGames ? {title: document.title, text: document.title + String.fromCharCode(10) + links} : {title: document.title, text: tools.dataset.message || '今天想開哪間店？來玩小當家！', url});
    } catch (error) {
      if (error.name !== 'AbortError') await copyLink();
    }
  };
}
