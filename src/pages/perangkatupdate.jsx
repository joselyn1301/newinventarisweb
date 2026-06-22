import { Box, Button, Card, CardBody, CardTitle, Input, Text } from "@chakra-ui/react"
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const PerangkatUpdate = () => {
    const [nama,setNama] = useState("");
    const [jenis,setJenis] = useState("");
    const [posisi,setPosisi] = useState("");
    const navigate = useNavigate();

    const {id} = useParams();
    console.log(id);

    const selectSatuPengguna = async () => {
        const url = `http://localhost/inventarisweb/satuperangkat.php?id=${id}`;
     
    try{
        const response = await axios.get(url);
        setNama(response.data["DATA"][0]["nama_perangkat"]);
        setJenis(response.data["DATA"][0]["jenis_perangkat"]);
        setPosisi(response.data["DATA"][0]["posisi"]);
    }catch (error) {
        console.log(error);
        }
    };

    useEffect(() => {
        selectSatuPengguna();
    }, []);

    const handleUpdate = async () => {
        const url =  "http://localhost/inventarisweb/perangkatupdate.php";
        const body = { nama_perangkat: nama, jenis_perangkat:jenis , posisi:posisi , id:id};

        try{
            const response = await axios.post(url,body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/perangkat");
            }else{
                // navigate("/dashboard/pengguna/update");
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
                        <Text>Update Perangkat</Text>
                    </CardTitle>
                </Card.Header>
                <CardBody gap="7px">
                    <Input value={nama} onChange={(e) => {setNama (e.target.value)}} placeholder="Nama Perangkat" type="text"/>
                    <Input value={jenis} onChange={(e) => {setJenis(e.target.value)}} placeholder="Jenis Perangkat" type="text"/>
                    <Input value={posisi} onChange={(e) => {setPosisi(e.target.value)}} placeholder="Posisi Perangkat" type="text"/>
                    <Button onClick={()=>{handleUpdate()}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>Update Perangkat</Text>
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


export default PerangkatUpdate;