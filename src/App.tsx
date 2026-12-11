import { UserProfileCard } from "./components/UserProfileCard";

function App() {
  return (
    <div>
      <UserProfileCard
        name="Евлампий"
        email="fghgfdrt4y@seff.com"
        avatarUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2M-xJuujffUCzzkDZOPfaVjaP2T088e--4D1Hr6dsLIhElHUSQpHxNfCY&s=10"
        role="user"
        isOnline
        age={24}
        bio="Занимаюсь программирование, ux/ui-дизайном, рисую, хожу на концерты, изучаю японский"
      />
      <UserProfileCard
        name="Ярослав"
        email="fff@fdf.er"
        role="guest"
        isOnline={false}
        age={24}
      />
    </div>
  );
}
export default App;
