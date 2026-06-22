import { Box, Button, Card, CardBody, CardTitle, Input, Text } from "@chakra-ui/react"
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const PenggunaCreate = () => {
    const [nama,setNama] = useState("");
    const [jabatan,setJabatan] = useState("");
    const [posisi,setPosisi] = useState("");
    const navigate = useNavigate();

    const handleTambah = async () => {
        const url =  "http://localhost/inventarisweb/insertkaryawan.php";
        const body = { nama_karyawan: nama, jabatan_karyawan:jabatan , posisi_karyawan:posisi};

        try{
            const response = await axios.post(url,body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/pengguna");
            }else{
                navigate("/dashboard/pengguna/tambah");
            }
        }catch(error){
            console.log(error);
        }
        
    };



    return(
        <>
         <Box
         display="flex"
         flexDirection="column"
         width="100dvw"
         height="100dvh"
         justifyContent="center"
         alignItems="center">
            <Card.Root  width="50dvw" shadowColor="bg.emphasized" shadow="lg">
                <Card.Header>
                    <CardTitle>
                        <Text>Form Tambah Pengguna</Text>
                    </CardTitle>
                </Card.Header>
                <CardBody gap="7px">
                    <Input onChange={(e) => {setNama(e.target.value)}} placeholder="Username" type="text"/>
                    <Input onChange={(e) => {setJabatan(e.target.value)}} placeholder="Jabatan" type="text"/>
                    <Input onChange={(e) => {setPosisi(e.target.value)}} placeholder="Posisi" type="text"/>
                    <Button onClick={()=>{handleTambah()}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>Tambah Pengguna</Text>
                    </Button>
                    <Button as={Link} to="/dashboard/pengguna" variant="outline" borderRadius="10px">
                    <Text>Kembali</Text>
                    </Button>
                </CardBody>
            </Card.Root>
         </Box>
        
        
        </>
    )
}


export default PenggunaCreate;