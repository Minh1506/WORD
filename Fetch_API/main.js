/* Sử dụng Fetch API để lấy dữ liệu JSON */
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json()) // Chuyển đổi response thành JSON
  .then(data => console.log(data)) // Hiển thị dữ liệu
  .catch(error => console.error("Lỗi:", error));//Xử lý lỗi nếu có

  
/* Dùng Async/Await để fetch dữ liệu */

async function getUser() {
    try {
      // Gửi một yêu cầu HTTP GET đến API
      const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
     // Chuyển đổi phản hồi thành JSON
      const user = await response.json();
      console.log(user);
    // Xử lý lỗi
    } catch (error) {
      console.error("Lỗi:", error);
    }
  }
  getUser();



