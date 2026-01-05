import DataDokumen from "@/components/Datas/DataDoukumen"; // Import komponen DataDokumen
import GetDataDokumen from "@/components/Datas/GetDataDokumen"; // Import komponen GetDataDokumen

interface ValidasiDokumenProps {
  dataUser: any; // Ideally, replace 'any' with a specific type or interface for better type checking
}

const ValidasiDokumen: React.FC<ValidasiDokumenProps> = ({ dataUser }) => {
  return (
    <div>
      {/* Tampilkan DataDokumen jika dataUser kosong atau null */}
      {dataUser === null || Object.keys(dataUser).length === 0 ? <DataDokumen /> : <GetDataDokumen dataUser={dataUser} />}
    </div>
  );
};

export default ValidasiDokumen;
