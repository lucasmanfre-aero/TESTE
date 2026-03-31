<?php
/*
 * Rotinas para realizar o cálculo de rotas entre pontos do UCM
 *
 * Pedro 2017
 */

header("Access-Control-Allow-Origin: *");

$andar = $_GET["andar"];
$lat   = $_GET["lat"];
$lon   = $_GET["lon"];
$json  = $_GET["json"];
$tipo  = $_GET["tipo"];

$query = "";

if ($tipo == "json") {


    $query = "SELECT public.nodes.id_topo, ST_AsGeoJSON(ST_Transform(public.nodes.geom, 4326)), public.nodes.andar
              FROM public.nodes
              WHERE public.nodes.andar = $andar 
              AND ST_intersects(ST_buffer(public.nodes.geom, 0.1), 
                  ST_Transform(ST_SetSRID(ST_GeomFromGeoJSON('$json'),4326),31982))";

 
}
elseif ($tipo == "latlon") {

    $query = "SELECT public.nodes.id_topo, ST_AsGeoJSON(ST_Transform(public.nodes.geom, 4326)), public.nodes.andar
              FROM public.nodes
              WHERE andar = $andar
              ORDER BY ST_Distance(public.nodes.geom, (SELECT ST_Transform(ST_GeomFromText('POINT($lon $lat)',4326), 31982))) asc
              LIMIT 1 ";
   
}
else
{
    echo "-1";
    return;
}

//$con_string = "host=localhost port=5432 dbname=ufpr_indoor user=postgres password=usuarioOGL";
$con_string = "host=200.17.248.19 port=5432 dbname=ufpr_indoor user=cepag_estagio password=#cepag";

if(!$dbcon = pg_connect($con_string)) die ("Erro ao conectar ao banco".pg_last_error($dbcon));

$result = pg_query($dbcon, $query);
while ($row = pg_fetch_row($result)) 
{
    echo "{ \"id_topo\": $row[0], \"geometry\": $row[1], \"andar\": $row[2] }";
    return;
}

?>
