# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/menu")
public class MenuController {
    private final MenuItemRepository repository;

    public MenuController(MenuItemRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public String listMenu(Model model) {
        model.addAttribute("items", repository.findAll());
        return "menu"; // صفحة Thymeleaf
    }

    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("item", new MenuItem());
        return "add-item";
    }

    @PostMapping("/add")
    public String addItem(@ModelAttribute MenuItem item) {
        repository.save(item);
        return "redirect:/menu";
    }

    @GetMapping("/edit/{id}")
    public String editForm(@PathVariable Long id, Model model) {
        model.addAttribute("item", repository.findById(id).orElseThrow());
        return "edit-item";
    }

    @PostMapping("/edit")
    public String editItem(@ModelAttribute MenuItem item) {
        repository.save(item);
        return "redirect:/menu";
    }

    @GetMapping("/delete/{id}")
    public String deleteItem(@PathVariable Long id) {
        repository.deleteById(id);
        return "redirect:/menu";
    }
}
