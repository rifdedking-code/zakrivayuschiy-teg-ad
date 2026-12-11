const memoryDialog = document.querySelector('#memory-dialog');
const openMemoryDialogButton = document.querySelector('.save-button');

openMemoryDialogButton.addEventListener('click', () => memoryDialog.showModal());

memoryDialog.addEventListener('click', (event) => {
  if (event.target === memoryDialog) {
    memoryDialog.close();
  }
});
