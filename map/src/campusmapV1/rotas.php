<?php
/*
 * Rotinas para realizar o cálculo de rotas entre pontos do UCM
 *
 * Pedro 2017
 */

header("Access-Control-Allow-Origin: *");

function caminhoMaisCurto($origem, $destino, $andar, $dbcon) 
{

	$query = "SELECT ST_AsGeoJSON(ST_Transform(geom, 4326)), (ROW_NUMBER() OVER (ORDER BY geom ASC))::integer AS id, cost, andar
					FROM public.base_rotas
					JOIN (SELECT * FROM pgr_dijkstra('SELECT id::integer, source::integer, target::integer, st_length(geom) as cost FROM public.base_rotas ', $origem, $destino, false, false) ) as route  
					ON route.id2 = public.base_rotas.id ";

    $result = pg_query($dbcon, $query);

	if (!$result) 
	{
		echo "Erro na consulta.";
		exit;
	}

	return $result;
	echo "consulta.";

	
} 
/* ---------------------------------------------------------------------------------------------- */
function result2JSON($result) 
{
	$tam =  pg_num_rows($result);
	$i=0;

	echo "[ \n";
	while ($row = pg_fetch_row($result)) 
	{
		if($i+1 < $tam)
		{
			echo "        { \"id\" : \"$row[1]\",  \"geom\" : $row[0], \"andar\" : \"$row[3]\", \"dist\" : \"$row[2]\"}, \n";	
		} 
		else 
		{
			echo "        { \"id\" : \"$row[1]\",  \"geom\" : $row[0], \"andar\" : \"$row[3]\", \"dist\" : \"$row[2]\"} \n";		
		}
		$i = $i+1;
	}
	echo "]";
}
/* ---------------------------------------------------------------------------------------------- */

$id_origem     = $_GET["id_origem"];
$andar_origem  = $_GET["andar_origem"];
$id_destino    = $_GET["id_destino"];
$andar_destino = $_GET["andar_destino"];
$formato       = $_GET["formato"];
$via           = $_GET["via"];


$con_string = "host=200.17.248.19 port=5432 dbname=CampusMap user=cepag_estagio password=#cepag";
if(!$dbcon = pg_connect($con_string)) die ("Erro ao conectar ao banco".pg_last_error($dbcon));

$resultado = caminhoMaisCurto($id_origem, $id_destino, 0, $dbcon);
result2JSON($resultado);

?>
