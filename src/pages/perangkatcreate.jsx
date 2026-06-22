import { Box, Button, Card, CardBody, CardTitle, Input, Text } from "@chakra-ui/react"
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const PerangkatCreate = () => {
    const [nama,setNama] = useState("");
    const [jenis,setJenis] = useState("");
    const [posisi,setPosisi] = useState("");
    const navigate = useNavigate();

    const handleTambah = async () => {
        const url =  "http://localhost/inventarisweb/perangkatinsert.php";
        const body = { nama_perangkat: nama, jenis_perangkat:jenis , posisi:posisi};

        try{
            const response = await axios.post(url,body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/perangkat");
            }else{
                navigate("/dashboard/perangkat/tambah");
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
                        <Text>Form Tambah Perangkat</Text>
                    </CardTitle>
                </Card.Header>
                <CardBody gap="7px">
                    <Input onChange={(e) => {setNama(e.target.value)}} placeholder="Nama Perangkat" type="text"/>
                    <Input onChange={(e) => {setJenis(e.target.value)}} placeholder="Jenis Perangkat" type="text"/>
                    <Input onChange={(e) => {setPosisi(e.target.value)}} placeholder="Posisi" type="text"/>
                    <Button onClick={()=>{handleTambah()}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>Tambah Perangkat</Text>
                    </Button>
                    <Button as={Link} to="/dashboard/perangkat" variant="outline" borderRadius="10px">
                    <Text>Kembali</Text>
                    </Button>
                </CardBody>
            </Card.Root>
         </Box>
        
        
        </>
    )
}


export default PerangkatCreate;