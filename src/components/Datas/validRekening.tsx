import GetDataRekening from "@/components/Datas/GetDataRekening"; // Import komponen GetDataDokumen
import DataRekening from "./DataRekening";

const ValidasiDokumen = ({ dataUser }: { dataUser: any }) => {
  return (
    <div>
      {/* Tampilkan DataDokumen jika nib_perusahaan kosong atau null */}
      {dataUser === null ? <DataRekening /> : <GetDataRekening dataUser={dataUser} />}
    </div>
  );
};

export default ValidasiDokumen;
