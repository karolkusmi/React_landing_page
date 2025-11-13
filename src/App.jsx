import Header from './components/Header';
import Footer from './components/Footer';
import CardItem from './components/Card';

import './App.css';

function App() {
  return (
    <>
      <Header />
      <div className="container mt-4 d-flex gap-3 flex-wrap">
        <CardItem
          titulo="Granada"
          texto="La granada es rica en antioxidantes y vitamina C."
          imagen="https://cdn.pixabay.com/photo/2021/06/12/08/38/pomegranate-6330328_1280.jpg"
        />
        <CardItem
          titulo="Calabaza"
          texto="La calabaza aporta fibra y betacarotenos."
          imagen="https://cdn.pixabay.com/photo/2022/10/03/15/07/pumpkin-7496159_1280.jpg"
        />
        <CardItem
          titulo="Níscalo"
          texto="La calabaza aporta fibra y betacarotenos."
          imagen="https://cdn.pixabay.com/photo/2020/10/25/09/34/mushrooms-5683658_1280.jpg"
        />
        <CardItem
          titulo="Higo"
          texto="El higo es una fruta rica en fibra, antioxidantes y minerales."
          imagen="https://cdn.pixabay.com/photo/2016/08/25/20/11/figs-1620590_1280.jpg"
        />
        <CardItem
          titulo="Naranja"
          texto="La naranja es una fruta cítrica rica en vitamina C, que fortalece el sistema inmunológico."
          imagen="https://cdn.pixabay.com/photo/2022/02/25/08/13/blood-oranges-7033738_1280.jpg"
        />
        <CardItem
          titulo="Apio"
          texto="El apio es una verdura ligera y muy hidratante, rica en antioxidantes, fibra y minerales."
          imagen="https://cdn.pixabay.com/photo/2019/04/04/01/02/celery-juice-4101755_1280.jpg"
        />
      </div>
      <Footer />
    </>
  );
}

export default App;
