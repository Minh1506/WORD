function Welcome({ isLoggedIn, userName }) {
  // Return sớm
  if (!isLoggedIn) {
    return <h1>Vui lòng đăng nhập</h1>;
  }

  return (
    <div>
      {/* Toán tử ba ngôi */}
      <h1>{userName ? `Chào ${userName}` : "Chào khách"}</h1>
      {/* Toán tử && */}
      {isLoggedIn && <button>Đăng xuất</button>}
    </div>
  );
}

function App() {
  return (
    <div>
      <Welcome isLoggedIn={true} userName="Nam" />
      <Welcome isLoggedIn={false} />
    </div>
  );
}
export default App;