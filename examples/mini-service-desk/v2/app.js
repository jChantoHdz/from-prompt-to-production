const requests = [];
const form = document.querySelector('#request-form');
const titleField = document.querySelector('#request-title');
const descriptionField = document.querySelector('#request-description');
const summary = document.querySelector('#summary');
const clearButton = document.querySelector('#clear-completed');
const list = document.querySelector('#request-list');

function render() {
  list.replaceChildren();
  const doneCount = requests.filter(request => request.done).length;
  clearButton.disabled = doneCount === 0;
  summary.textContent = `${requests.length} requests, ${doneCount} completed`;

  requests.forEach(request => {
    const item = document.createElement('li');
    const heading = document.createElement('strong');
    const detail = document.createElement('p');
    const status = document.createElement('p');
    const action = document.createElement('button');

    heading.textContent = request.title;
    detail.textContent = request.description;
    status.textContent = request.done ? 'Completed' : 'Open';
    action.textContent = request.done ? 'Completed' : 'Mark complete';
    action.disabled = request.done;
    action.addEventListener('click', () => {
      request.done = true;
      render();
    });

    item.append(heading, detail, status, action);
    list.append(item);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleField.value.trim();
  if (!title) return;
  requests.push({
    title,
    description: descriptionField.value.trim(),
    done: false
  });
  form.reset();
  titleField.focus();
  render();
});

clearButton.addEventListener('click', () => {
  for (let i = requests.length - 1; i >= 0; i--) {
    if (requests[i].done) requests.splice(i, 1);
  }
  render();
});

render();
