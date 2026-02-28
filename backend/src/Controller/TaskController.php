namespace App\Controller;

use App\Entity\Task;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class TaskController extends AbstractController
{
    #[Route('/api/tasks', methods: ['GET'])]
    public function index(EntityManagerInterface $em): JsonResponse
    {
        return $this->json($em->getRepository(Task::class)->findAll());
    }

    #[Route('/api/tasks', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $task = new Task();
        $task->setTitle($data['title']);
        $task->setStatus("todo");

        $em->persist($task);
        $em->flush();

        return $this->json($task);
    }

    #[Route('/api/tasks/{id}', methods: ['PUT'])]
    public function update($id, Request $request, EntityManagerInterface $em): JsonResponse
    {
        $task = $em->getRepository(Task::class)->find($id);
        $data = json_decode($request->getContent(), true);

        $task->setStatus($data['status']);
        $em->flush();

        return $this->json($task);
    }

    #[Route('/api/tasks/{id}', methods: ['DELETE'])]
    public function delete($id, EntityManagerInterface $em): JsonResponse
    {
        $task = $em->getRepository(Task::class)->find($id);

        $em->remove($task);
        $em->flush();

        return $this->json(["message" => "deleted"]);
    }
}