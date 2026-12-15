const visible = new Set();
const count = document.querySelector('#count');
const list = document.querySelector('#list');

for (let i = 1; i <= 1000; i++) {
  const block = document.createElement('div');
  block.className = 'block';
  block.textContent = 'Block ' + i;
  // the browser reports when it starts or stops rendering the block
  block.addEventListener('contentvisibilityautostatechange', (event) => {
    event.skipped ? visible.delete(i) : visible.add(i);
    count.textContent = visible.size;
  });
  list.append(block);
}
