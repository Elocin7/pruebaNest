import { Controller, Get, Render } from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {

  // Inyectamos el servicio para poder usar sus métodos.
  constructor(private readonly categoryService: CategoryService) {}
  @Get()
  @Render('categories')
  async findAll(){
    const allCategories = await this.categoryService.findAll();

    const categoriesWithImages = allCategories.map(category=>{
      const pictureBase64 = category.picture ? category.picture.toString('base64') : null;
      return {
        ...category,
        pictureBase64
      };
    });
    return { items: categoriesWithImages }
  }
}
