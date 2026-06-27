import ReloadPrompt from "@/components/ReloadPrompt";
import MainLayout from "./components/mainLayout";
import BottleGame from "./components/bottleGame";

const App: React.FC = () => {
  return <>
    <MainLayout>
      <BottleGame
        names={[
          "علی",
          "رضا",
          "مریم",
          "سارا",
          "محمد",
          "نگار",
          "حسین",
          "ندا"
        ]}
      />
    </MainLayout>
    <ReloadPrompt />
  </>;
}

export default App;
